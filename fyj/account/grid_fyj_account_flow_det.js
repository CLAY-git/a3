Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_customer_account = Jxstar.findComboData('fyj_customer_account');

	var cols = [
	{col:{header:'单据类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_customer_account
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_customer_account[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_customer_account.length; i++) {
				if (Datafyj_customer_account[i][0] == value)
					return Datafyj_customer_account[i][1];
			}
		}}, field:{name:'fyj_account_flow_det__fyj_order_type',type:'string'}},
	{col:{header:'来源单号', width:179, sortable:true}, field:{name:'fyj_account_flow_det__fyj_src_code',type:'string'}},
	{col:{header:'待核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_account_flow_det__fyj_not_money',type:'float'}},
	{col:{header:'*核销金额', width:144, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_account_flow_det__fyj_flow_money',type:'float'}},
	{col:{header:'备注', width:361, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_account_flow_det__fyj_memo',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_account_flow_det__fyj_order_id',type:'string'}},
	{col:{header:'收款单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_account_flow_det__fyj_flow_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_account_flow_det__fyj_det_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_account_flow_det__fyj_src_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_account_flow_det'
	};
	
	
	config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_customer_id = pform.get('fyj_account_flow__fyj_customer_id');
        var options= {
            whereSql: 'v_sales.fyj_customer_id = ?',
            whereValue: fyj_customer_id,
            whereType: 'string',
        };
        return options;
    }
 }
		
	return new Jxstar.GridNode(config);
}