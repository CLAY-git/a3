Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'委外状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pur_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pur_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pur_state.length; i++) {
				if (Datafyj_pur_state[i][0] == value)
					return Datafyj_pur_state[i][1];
			}
		}}, field:{name:'fyj_need_entrust_list__fyj_entrust_state',type:'string'}},
	{col:{header:'订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_customer_name',type:'string'}},
	{col:{header:'客户订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_customer_order',type:'string'}},
	{col:{header:'货品编码', width:134, sortable:true}, field:{name:'fyj_need_entrust_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:159, sortable:true}, field:{name:'fyj_need_entrust_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:106, sortable:true}, field:{name:'fyj_need_entrust_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:121, sortable:true}, field:{name:'fyj_need_entrust_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:44, sortable:true}, field:{name:'fyj_need_entrust_list__fyj_unit',type:'string'}},
	{col:{header:'销售数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_need_entrust_list__fyj_order_num',type:'float'}},
	{col:{header:'建议委外数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_need_entrust_list__fyj_proposal_num',type:'float'}},
	{col:{header:'供应商名称', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_supplier", "layoutPage":"", "sourceField":"fyj_base_supplier.fyj_supplier_code;fyj_supplier_name;fyj_supplier_id;", "targetField":"fyj_need_entrust_list.fyj_supplier_code;fyj_supplier_name;fyj_supplier_id;", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_need_entrust_list.fyj_supplier_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_need_entrust_list_editgrid');
			}
		})}, field:{name:'fyj_need_entrust_list__fyj_supplier_name',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'委外数量', width:96, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_need_entrust_list__fyj_entrust_num',type:'float'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_supplier_code',type:'string'}},
	{col:{header:'已委外数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_need_entrust_list__fyj_yet_num',type:'float'}},
	{col:{header:'未委外数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_need_entrust_list__fyj_not_num',type:'float'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_order_det_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_customer_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_order_id',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_supplier_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_list_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_product_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_src_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'fyj_need_entrust_list__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_need_entrust_list__fyj_modify_date',type:'date'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_edit_dept',type:'string'}},
	{col:{header:'单据日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_need_entrust_list__fyj_edit_date',type:'date'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_entrust_list__fyj_edit_deptid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_need_entrust_list'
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
        if (retData.destFunId == 'fyj_entrust_order_det') {
            params = 'funid=fyj_need_entrust_list&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=afterImpList';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};



config.eventcfg = {
    createEntrustOrder:function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var endcall = function(data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外订单,打开委外订单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId='fyj_entrust_order';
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
        var params = 'funid=fyj_need_entrust_list&eventcode=createEntrustOrder';
        for (var i = 0; i < records.length; i++) { 
            params += '&keyid='+records[i].get('fyj_need_entrust_list__fyj_list_id'); 
        }
        Request.postRequest(params, endcall);
    },
    
    //批量设置供应商
    fyj_supplier_name: function(){
		var devicecardids = '';
		var records = this.grid.getSelectionModel().getSelections();
		if (records==null||records.length==0){
			JxHint.alert("请至少选择一条记录！");
			return;
		} 
		for (var i = 0; i < records.length; i++) {
			var fyj_list_id = records[i].get('fyj_need_entrust_list__fyj_list_id');
			devicecardids += '&keyid=' + fyj_list_id
		}
		this.createWindowLocat(devicecardids)
		
	},
	exebaoLocat: function(planids, form) {			
		var params = 'funid=fyj_need_entrust_list' + planids;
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
						  {xtype:'trigger', fieldLabel:'选择供应商', name:'fyj_need_entrust_list__fyj_supplier_name',
								anchor:'100%', triggerClass:'x-form-search-trigger',
								maxLength:400, allowBlank:false, labelStyle:'color:#0000FF;', labelSeparator:'*', editable:false,
								onTriggerClick: function() {
									var selcfg = {pageType:'combogrid', nodeId:'sel_base_supplier', layoutPage:'', sourceField:'fyj_base_supplier.fyj_supplier_code;fyj_supplier_name;fyj_supplier_id', targetField:'fyj_need_entrust_list.fyj_supplier_code;fyj_supplier_name;fyj_supplier_id', isSame:'0', isShowData:'1', isMoreSelect:'0',isReadonly:'0',fieldName:'fyj_need_entrust_list.fyj_supplier_name'};
									JxSelect.createSelectWin(selcfg, this, 'node_doss_depar_form1');
								}},{xtype:'hidden', fieldLabel:'供应商ID', name:'fyj_need_entrust_list__fyj_supplier_id', anchor:'100%'},
                                   {xtype:'hidden', fieldLabel:'供应商编码', name:'fyj_need_entrust_list__fyj_supplier_code', anchor:'100%'}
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
	}
}
		
	return new Jxstar.GridNode(config);
}