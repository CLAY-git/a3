config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;


    event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData)||Ext.isEmpty(retData.data) || retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if(retData.destFunId == 'fyj_process_entrust_order_det'){
            params = 'funid=fyj_process_entrust_order_det&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=upDeliveryDate';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};

config.eventcfg = {
    //批量设置供应商
    fyj_supplier_name: function(){
		var devicecardids = '';
		var records = this.grid.getSelectionModel().getSelections();
		if (records==null||records.length==0){
			JxHint.alert("请至少选择一条记录！");
			return;
		} 
		for (var i = 0; i < records.length; i++) {
			var fyj_list_id = records[i].get('fyj_process_entrust_list__fyj_list_id');
			devicecardids += '&keyid=' + fyj_list_id
		}
		this.createWindowLocat(devicecardids)
		
	},
    exebaoLocat: function(planids, form) {			
		var params = 'funid=fyj_process_entrust_list' + planids;
		params += JxUtil.getFormValues(form, false);
		params += '&pagetype=grid&eventcode=fyj_supplier_name';
		var self = this;
		var endcall = function(data) {
			//重新加载数据
			self.grid.getStore().reload();
		};
		//发送请求
		Request.postRequest(params, endcall);
	},
	
	//创建选择供应商对话框
	createWindowLocat: function(planids) {
		var self = this;
		var dataForm = new Ext.form.FormPanel({
				id: 'node_doss_depar_form1',
				style: 'padding:5px;',
				border: false,
				frame: false,
				baseCls: 'x-plain',
				items: [{
					anchor:'100%',
					border: false,
					layout:'column',
					autoHeight:true,
					items:[{
						border:false,
						columnWidth:1,
						layout:'form',
						style: 'padding-left:10px;',
						items:[
						  {xtype:'trigger', fieldLabel:'选择供应商', name:'fyj_process_entrust_list__fyj_supplier_name',
								anchor:'100%', triggerClass:'x-form-search-trigger',
								maxLength:400, allowBlank:false, labelStyle:'color:#0000FF;', labelSeparator:'*', editable:false,
								onTriggerClick: function() {
									var selcfg = {pageType:'combogrid', nodeId:'sel_base_supplier', layoutPage:'', sourceField:'fyj_base_supplier.fyj_supplier_code;fyj_supplier_name;fyj_supplier_id', targetField:'fyj_process_entrust_list.fyj_supplier_code;fyj_supplier_name;fyj_supplier_id', isSame:'0', isShowData:'1', isMoreSelect:'0',isReadonly:'0',fieldName:'fyj_process_entrust_list.fyj_supplier_name'};
									JxSelect.createSelectWin(selcfg, this, 'node_doss_depar_form1');
								}},{xtype:'hidden', fieldLabel:'供应商ID', name:'fyj_process_entrust_list__fyj_supplier_id', anchor:'100%'},
                                   {xtype:'hidden', fieldLabel:'供应商编码', name:'fyj_process_entrust_list__fyj_supplier_code', anchor:'100%'}
						   ]
					    }]
				}]
			});
		//添加缺省值
		var form = dataForm.getForm();
		var self = this;
		//创建对话框
		var win = new Ext.Window({
			title:	'选择供应商目录',
			layout:'fit',
			width:300,
			height:180,
			resizable: false,
			modal: true,
			closeAction:'close',
			items:[dataForm],

			buttons: [{
				text:jx.base.ok,		//'确定'
				handler:function(){
					//数据校验
					if (!form.isValid()) {
						JxHint.alert(jx.event.datavalid);	//'请确保输入的数据正确完整！'
						return;
					}
					self.exebaoLocat(planids, form);
					win.close();
				}
			},{
				text:jx.base.cancel,	//'取消'
				handler:function(){win.close();}
			}]
		});
		win.show();
	},
    //生成工序委外单
    createPEOrder:function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var endcall = function(data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外订单,打开委外订单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId='fyj_process_entrust_order';
                var pageParam = {
                    pageType: 'form', 
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: '',
                    showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
		};
        //发送请求
        var params = 'funid=fyj_process_entrust_list&eventcode=createPEOrder';
        for (var i = 0; i < records.length; i++) { 
            params += '&keyid='+records[i].get('fyj_process_entrust_list__fyj_list_id'); 
        }
        Request.postRequest(params, endcall);
    }
    
    
}

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_work_id = record.get('fyj_process_entrust_list__fyj_work_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'7\',\'' + fyj_work_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_entrust_list__fyj_work_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
