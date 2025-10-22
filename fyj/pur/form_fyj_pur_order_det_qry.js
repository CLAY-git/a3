Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
		var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.495,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'采购状态', name:'fyj_pur_order_det__fyj_sales_state', anchor:'100%', maxLength:1},
					{xtype:'textfield', fieldLabel:'采购单号', name:'fyj_pur_order__fyj_order_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'型号规格', name:'fyj_pur_order_det__fyj_product_size', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'单位', name:'fyj_pur_order_det__fyj_unit', anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'采购数量', name:'fyj_pur_order_det__fyj_order_num', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'单价', name:'fyj_pur_order_det__fyj_price', anchor:'100%', maxLength:22},
					{xtype:'textfield', fieldLabel:'供应商名称', name:'fyj_pur_order__fyj_supplier_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'供应商编码', name:'fyj_pur_order__fyj_supplier_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'预计交货日期', name:'fyj_pur_order_det__fyj_delivery_date', format:'Y-m-d', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'备注', name:'fyj_pur_order_det__fyj_det_memo', anchor:'100%', maxLength:200},
					{xtype:'hidden', fieldLabel:'业务员id', name:'fyj_pur_order__fyj_sales_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'供应商id', name:'fyj_pur_order__fyj_supplier_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'货品id', name:'fyj_pur_order_det__fyj_product_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.495,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品编码', name:'fyj_pur_order_det__fyj_product_code', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'货品名称', name:'fyj_pur_order_det__fyj_product_name', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_pur_order__fyj_edit_user', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_pur_order__fyj_edit_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_pur_order__fyj_edit_dept', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'金额', name:'fyj_pur_order_det__fyj_money', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'已入库数量', name:'fyj_pur_order_det__fyj_yet_num', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'未出库数量', name:'fyj_pur_order_det__fyj_not_num', anchor:'100%', maxLength:22},
					{xtype:'textfield', fieldLabel:'业务员', name:'fyj_pur_order__fyj_sales_user', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_pur_order_det__fyj_det_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_pur_order__fyj_edit_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'订单id', name:'fyj_pur_order_det__fyj_order_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_pur_order__fyj_edit_deptid', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_pur_order_det_qry'
	};

	
	
	
	return new Jxstar.FormNode(config);
}