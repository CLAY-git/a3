Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'订单状态', width:87, sortable:true, hidden:true, defaultval:'1', align:'center',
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
		}}, field:{name:'fyj_sales_order_det__fyj_sales_state',type:'string'}},
	{col:{header:'*货品编码', width:127, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_sales_order_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_sales_order_det', combo, 'node_fyj_sales_order_det_editgrid');
			}}
		})}, field:{name:'fyj_sales_order_det__fyj_product_code',type:'string'}},
	{col:{header:'*货品名称', width:180, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:150, name:'fyj_sales_order_det__fyj_product_name', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_sales_order_det', combo, 'node_fyj_sales_order_det_editgrid');
			}}
		})}, field:{name:'fyj_sales_order_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:158, sortable:true}, field:{name:'fyj_sales_order_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:146, sortable:true}, field:{name:'fyj_sales_order_det__fyj_product_type',type:'string'}},
	{col:{header:'*单位', width:66, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_product_unit_det", "layoutPage":"", "sourceField":"fyj_base_product_unit_det.fyj_type_unit;", "targetField":"fyj_sales_order_det.fyj_unit;", "whereSql":"fyj_base_product_unit_det.fyj_product_id = ?", "whereValue":"[fyj_sales_order_det__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_sales_order_det.fyj_unit"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_sales_order_det_editgrid');
			}
		})}, field:{name:'fyj_sales_order_det__fyj_unit',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*销售数量', width:85, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_order_num',type:'float'}},
	{col:{header:'*单价', width:71, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_money',type:'float'}},
	{col:{header:'已出货数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_yet_num',type:'float'}},
	{col:{header:'未出货数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_not_num',type:'float'}},
	{col:{header:'预计交货日期', width:155, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order_det__fyj_delivery_date',type:'date'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_order_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_product_id',type:'string'}},
	{col:{header:'默认仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_det__fyj_house_name',type:'string'}},
	{col:{header:'默认仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_house_id',type:'string'}},
	{col:{header:'未下生产数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_not_work_num',type:'float'}},
	{col:{header:'已下生产数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_yet_work_num',type:'float'}},
	{col:{header:'未开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_invoice_not_money',type:'float'}},
	{col:{header:'已开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_invoice_yet_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_not_money',type:'float'}},
	{col:{header:'备注', width:315, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_sales_order_det__fyj_det_memo',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_sales_order_det'
	};
	
	config.param.substat = true;

	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    //表格编辑后事件
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_sales_order_det__fyj_order_num' || e.field == 'fyj_sales_order_det__fyj_price' || e.field == 'fyj_sales_order_det__fyj_product_code' || e.field == 'fyj_sales_order_det__fyj_product_name') {
            var fyj_order_num = e.record.get('fyj_sales_order_det__fyj_order_num'); //销售数量
            var fyj_price = e.record.get('fyj_sales_order_det__fyj_price'); //单价
			if (!fyj_order_num || fyj_order_num.length <= 0||parseFloat(fyj_order_num) <= 0) {
				e.record.set('fyj_sales_order_det__fyj_order_num', '0');
				fyj_in_num = e.record.get('fyj_sales_order_det__fyj_order_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_sales_order_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_sales_order_det__fyj_price'); //采购数量
			}
            e.record.set('fyj_sales_order_det__fyj_money', parseFloat(fyj_order_num) * parseFloat(fyj_price));
            e.record.set('fyj_sales_order_det__fyj_not_num', fyj_order_num);
            e.record.set('fyj_sales_order_det__fyj_yet_num', "0");
            e.record.set('fyj_sales_order_det__fyj_not_work_num', fyj_order_num);
            e.record.set('fyj_sales_order_det__fyj_yet_work_num', "0");
        }
    });

    event.on('beforecreate', function (ge) {
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var delivery_date = pf.get('fyj_sales_order__fyj_delivery_date');
        if (delivery_date != null || delivery_date.length > 0) {
            record.set('fyj_sales_order_det__fyj_delivery_date', delivery_date);
        }
    });
};
		
	return new Jxstar.GridNode(config);
}