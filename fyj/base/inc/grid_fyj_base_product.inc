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
        if (retData.destFunId == 'fyj_pur_order_det') {
            params = 'funid=fyj_pur_order_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upDeliveryDate';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        if (retData.destFunId == 'fyj_sales_order_det') {
            params = 'funid=fyj_sales_order_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upDeliveryDate2';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        if (retData.destFunId == 'fyj_process_route_product') {
            params = 'funid=fyj_process_route_product&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upProcessState';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        if (retData.destFunId == 'fyj_entrust_order_det') {
            params = 'funid=fyj_entrust_order_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upDeliveryDate';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        //if (retData.destFunId == 'fyj_pur_back_det') {
        //    params = 'funid=fyj_pur_back_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_product_out_det') {
        //    params = 'funid=fyj_product_out_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_entrust_back_det') {
        //    params = 'funid=fyj_entrust_back_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_entrust_mat_out_det') {
        //    params = 'funid=fyj_entrust_mat_out_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //       retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_other_out_det') {
        //    params = 'funid=fyj_other_out_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //   var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //   }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_work_pick_det') {
        //    params = 'funid=fyj_work_pick_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_product_borrow_det') {
        //    params = 'funid=fyj_product_borrow_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_product_split_f_det') {
        //    params = 'funid=fyj_product_split_f_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
    });
};

config.eventcfg = {
    revokeOrder: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            var endcall = function (data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_base_product&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) {
                params += '&keyid=' + records[i].get('fyj_base_product__fyj_product_id');
                var auditing = records[i].get('fyj_base_product__fyj_auditing');
                if (auditing != '3') {
                    JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
                    return;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    disable_product: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            self.grid.getStore().reload();
        }
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=2';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_base_product__fyj_product_id');
        }
        Request.postRequest(params, hdcall);
    },
    enable_product: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            self.grid.getStore().reload();
        }
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=1';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_base_product__fyj_product_id');
        }
        Request.postRequest(params, hdcall);
    },
	/**
	* public
	* 删除事件
	**/
	del2 : function() {
		var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records)) return;

		if (this.checkAudit()) return;
		if (this.fireEvent('beforedelete', this, records) == false) return;

		var self = this;
		var hdcall = function() {
			//取选择记录的主键值
			var params = 'funid='+ self.define.nodeid;
			for (var i = 0; i < records.length; i++) {
				params += '&keyid=' + records[i].get(self.define.pkcol);
			}

			//设置请求的参数
			params += '&pagetype=grid&eventcode=delete2';

			//删除后要处理的内容
			var endcall = function(data) {
				//统计主表中的统计字段值
				if (self.grid.gridNode.param.substat) {
					self.substat(self.grid);
				}
				self.fireEvent('afterdelete', self, data);
				//重新加载数据
				self.grid.getStore().reload();
			};

			//发送请求
			Request.postRequest(params, endcall);
		};
		//确定删除选择的记录吗？
		Ext.Msg.confirm(jx.base.hint, jx.project.tip153, function(btn) {
			if (btn == 'yes') {

				hdcall();
			}
		});
	}
}
