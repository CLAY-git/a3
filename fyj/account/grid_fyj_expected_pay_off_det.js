Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_supplier_account = Jxstar.findComboData('fyj_supplier_account');

	var cols = [
	{col:{header:'单据类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_supplier_account
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_supplier_account[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_supplier_account.length; i++) {
				if (Datafyj_supplier_account[i][0] == value)
					return Datafyj_supplier_account[i][1];
			}
		}}, field:{name:'fyj_expected_pay_off_det__fyj_order_type',type:'string'}},
	{col:{header:'来源单号', width:138, sortable:true}, field:{name:'fyj_expected_pay_off_det__fyj_src_code',type:'string'}},
	{col:{header:'待核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_pay_off_det__fyj_not_money',type:'float'}},
	{col:{header:'*核销金额', width:135, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_pay_off_det__fyj_flow_money',type:'float'}},
	{col:{header:'备注', width:228, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_expected_pay_off_det__fyj_memo',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_det__fyj_src_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_det__fyj_det_id',type:'string'}},
	{col:{header:'核销单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_det__fyj_off_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_det__fyj_order_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_expected_pay_off_det'
	};
	
	
	config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_customer_id = pform.get('fyj_expected_pay_off__fyj_supplier_id');
        var options= {
            whereSql: 'v_pur.fyj_supplier_id = ?',
            whereValue: fyj_customer_id,
            whereType: 'string',
        };
        return options;
    }
 }
		
	return new Jxstar.GridNode(config);
}