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
		}}, field:{name:'fyj_supplier_account_det__fyj_order_type',type:'string'}},
	{col:{header:'来源单号', width:187, sortable:true}, field:{name:'fyj_supplier_account_det__fyj_src_code',type:'string'}},
	{col:{header:'订单编号', width:137, sortable:true}, field:{name:'fyj_supplier_account_det__fyj_order_code',type:'string'}},
	{col:{header:'货品编码', width:135, sortable:true}, field:{name:'fyj_supplier_account_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:172, sortable:true}, field:{name:'fyj_supplier_account_det__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:100, sortable:true}, field:{name:'fyj_supplier_account_det__fyj_product_size',type:'string'}},
	{col:{header:'单位', width:60, sortable:true}, field:{name:'fyj_supplier_account_det__fyj_unit',type:'string'}},
	{col:{header:'单据数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_supplier_account_det__fyj_account_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_supplier_account_det__fyj_price',type:'float'}},
	{col:{header:'对账金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_supplier_account_det__fyj_money',type:'float'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_supplier_account_det__fyj_order_id',type:'string'}},
	{col:{header:'采购订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_supplier_account_det__fyj_order_det_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_supplier_account_det__fyj_det_id',type:'string'}},
	{col:{header:'对账单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_supplier_account_det__fyj_account_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_supplier_account_det__fyj_product_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_supplier_account_det__fyj_src_id',type:'string'}},
	{col:{header:'来源单据明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_supplier_account_det__fyj_src_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_supplier_account_det'
	};
	
	config.param.substat = true;

	config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_supplier_id = pform.get('fyj_supplier_account__fyj_supplier_id');
        var options= {
            whereSql: 'v_pur_items.fyj_supplier_id = ?',
            whereValue: fyj_supplier_id,
            whereType: 'string',
        };
        return options;
    }
 }
		
	return new Jxstar.GridNode(config);
}