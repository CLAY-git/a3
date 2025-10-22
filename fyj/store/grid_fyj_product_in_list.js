Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_in_state = Jxstar.findComboData('fyj_in_state');

	var cols = [
	{col:{header:'入库状态', width:115, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_in_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_in_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_in_state.length; i++) {
				if (Datafyj_in_state[i][0] == value)
					return Datafyj_in_state[i][1];
			}
		}}, field:{name:'fyj_product_in_list__fyj_in_state',type:'string'}},
	{col:{header:'生产单号', width:197, sortable:true}, field:{name:'fyj_product_in_list__fyj_work_code',type:'string'}},
	{col:{header:'货品编码', width:139, sortable:true}, field:{name:'fyj_product_in_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:155, sortable:true}, field:{name:'fyj_product_in_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:149, sortable:true}, field:{name:'fyj_product_in_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:198, sortable:true}, field:{name:'fyj_product_in_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:48, sortable:true}, field:{name:'fyj_product_in_list__fyj_unit',type:'string'}},
	{col:{header:'申请数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_list__fyj_num',type:'float'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'已入库数', width:131, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_list__fyj_yet_num',type:'float'}},
	{col:{header:'未入库数', width:141, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_list__fyj_not_num',type:'float'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_list__fyj_sales_userid',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_list__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_list__fyj_list_id',type:'string'}},
	{col:{header:'*仓库', width:100, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_name;fyj_house_id;", "targetField":"fyj_product_in_list.fyj_house_name;fyj_house_id;", "whereSql":"fyj_base_house.fyj_house_type = '0'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_in_list.fyj_house_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_in_list_editgrid');
			}
		})}, field:{name:'fyj_product_in_list__fyj_house_name',type:'string'}},
	{col:{header:'修改日期', width:134, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_in_list__fyj_modify_date',type:'date'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_list__fyj_house_id',type:'string'}},
	{col:{header:'工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_list__fyj_work_id',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_use_sn',type:'string'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_list__fyj_is_plan',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'fyj_product_in_list__fyj_modify_user',type:'string'}},
	{col:{header:'采购单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_pur_price',type:'float'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_list__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_in_list__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_list__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_list__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_list__fyj_edit_deptid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_in_list'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    event.on('afterimport', function (e, retData) {
        var self = this;
        if (Ext.isEmpty(retData) || Ext.isEmpty(retData.data) || retData.data.length == 0)
            return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if (retData.destFunId == 'fyj_product_in_det') {
            params = 'funid=fyj_product_in_list&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=afterImpList';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};

config.eventcfg = {
    //入库按钮
    productin: function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var endcall = function(data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId='fyj_product_in';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
		};
        //发送请求
        var params = 'funid=fyj_product_in_list&eventcode=productin';
        for (var i = 0; i < records.length; i++) { 
            params += '&keyid='+records[i].get('fyj_product_in_list__fyj_list_id'); 
            params += '&workid='+records[i].get('fyj_product_in_list__fyj_work_id'); 
        }
        Request.postRequest(params, endcall);
    },
    //批量设置仓库
        fyj_house_name: function(){
		var devicecardids = '';
		var records = this.grid.getSelectionModel().getSelections();
		if (records==null||records.length==0){
			JxHint.alert("请至少选择一条记录！");
			return;
		} 
		for (var i = 0; i < records.length; i++) {
			var fyj_list_id = records[i].get('fyj_product_in_list__fyj_list_id');
			devicecardids += '&keyid=' + fyj_list_id
		}
		this.createWindowLocat(devicecardids)
		
	},
	exebaoLocat: function(planids, form) {			
		var params = 'funid=fyj_product_in_list' + planids;
		params += JxUtil.getFormValues(form, false);
		params += '&pagetype=grid&eventcode=fyj_house_name';
		var self = this;
		var endcall = function(data) {
			//重新加载数据
			self.grid.getStore().reload();
		};
		//发送请求
		Request.postRequest(params, endcall);
	},
	
	//创建选择仓库对话框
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
						  {xtype:'trigger', fieldLabel:'选择仓库', name:'fyj_product_in_list__fyj_house_name',
								anchor:'100%', triggerClass:'x-form-search-trigger',
								maxLength:400, allowBlank:false, labelStyle:'color:#0000FF;', labelSeparator:'*', editable:false,
								onTriggerClick: function() {
									var selcfg = {pageType:'combogrid', nodeId:'sel_fyj_base_house', layoutPage:'', sourceField:'fyj_base_house.fyj_house_name;fyj_house_id', targetField:'fyj_product_in_list.fyj_house_name;fyj_house_id', isSame:'0', isShowData:'1', isMoreSelect:'0',isReadonly:'0',fieldName:'fyj_product_in_list.fyj_house_name'};
									JxSelect.createSelectWin(selcfg, this, 'node_doss_depar_form1');
								}},{xtype:'hidden', fieldLabel:'仓库ID', name:'fyj_product_in_list__fyj_house_id', anchor:'100%'}
						   ]
					    }]
				}]
			});
		//添加缺省值
		var form = dataForm.getForm();
		var self = this;
		//创建对话框
		var win = new Ext.Window({
			title:	'选择仓库目录',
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
	}
}

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_work_id = record.get('fyj_product_in_list__fyj_work_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'7\',\''+fyj_work_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_in_list__fyj_work_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}